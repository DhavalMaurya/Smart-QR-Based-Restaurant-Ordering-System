// components/dashboard/LiveOrderList.tsx
import { useState, useEffect, useContext } from 'react';
import Card from '@/components/ui/Card';
import LiveOrderItem from './LiveOrderItem';
import { getActiveOrders } from '@/services/apis/Order';
import { UserContext } from '@/context/User';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';

export default function LiveOrderList() {
  const { user } = useContext(UserContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user?.restaurant?.id) return;

    const restaurantId = user.restaurant.id;

    const fetchOrders = async () => {
      try {
        const response = await getActiveOrders(restaurantId);
        setOrders(response.data?.data || []);
      } catch (error) {
        console.error("Failed to load active orders.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();

    // WebSocket Setup
    const socket = new SockJS(`${import.meta.env.VITE_API_URL || 'http://localhost:8081'}/ws`);
    const stompClient = Stomp.over(socket);
    stompClient.debug = () => {};

    stompClient.connect({}, () => {
      stompClient.subscribe(`/topic/restaurant/${restaurantId}/orders`, (message) => {
        const updatedOrder = JSON.parse(message.body);
        
        setOrders(prev => {
          const exists = prev.some(o => o.orderId === updatedOrder.orderId);
          if (exists) {
            return prev.map(o => o.orderId === updatedOrder.orderId ? updatedOrder : o);
          } else {
            // New order, add to top
            return [updatedOrder, ...prev];
          }
        });
      });
    });

    return () => {
      if (stompClient.connected) {
        stompClient.disconnect();
      }
    };
  }, [user]);

  // Only show top 5 active orders
  const topOrders = orders.slice(0, 5);

  return (
    <Card className="p-4 min-h-[200px]">
      {isLoading ? (
        <div className="text-center text-(--color-subtext-light) py-8">Loading live orders...</div>
      ) : topOrders.length === 0 ? (
        <div className="text-center text-(--color-subtext-light) py-8">No active orders right now.</div>
      ) : (
        <div className="divide-y divide-(--color-border-light)">
          {topOrders.map((order) => (
            <LiveOrderItem 
              key={order.orderId} 
              order={order} 
              onStatusChange={(id, newStatus) => {
                setOrders(prev => prev.map(o => o.orderId === id ? { ...o, status: newStatus } : o));
              }}
            />
          ))}
        </div>
      )}
    </Card>
  );
}