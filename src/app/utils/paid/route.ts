// utils/api.ts
import axios from 'axios';

export const getSubscriptionData = async (userEmail: string) => {
  try {
    const response = await axios.get('api/checkPaid'); // Replace with your actual API endpoint
    const subscriptions = response.data;

    const filteredSubscriptions = subscriptions.filter(
      (subscription: any) =>
        subscription.email === userEmail &&
        subscription.status === 'active' &&
        new Date(subscription.renewsAt) > new Date()
    );

    return filteredSubscriptions;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
};
