import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import { adminAPI, analyticsAPI } from '@/lib/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const stats = [
  {
    title: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1%',
    trend: 'up',
    icon: DollarSign,
    description: 'from last month',
  },
  {
    title: 'Orders',
    value: '2,350',
    change: '+15.2%',
    trend: 'up',
    icon: ShoppingCart,
    description: 'from last month',
  },
  {
    title: 'Customers',
    value: '12,234',
    change: '+5.4%',
    trend: 'up',
    icon: Users,
    description: 'from last month',
  },
  {
    title: 'Products',
    value: '573',
    change: '-2.1%',
    trend: 'down',
    icon: Package,
    description: 'from last month',
  },
];

const revenueData = [
  { name: 'Jan', revenue: 4000, orders: 240 },
  { name: 'Feb', revenue: 3000, orders: 198 },
  { name: 'Mar', revenue: 5000, orders: 300 },
  { name: 'Apr', revenue: 4500, orders: 278 },
  { name: 'May', revenue: 6000, orders: 389 },
  { name: 'Jun', revenue: 5500, orders: 349 },
  { name: 'Jul', revenue: 7000, orders: 430 },
];

const categoryData = [
  { name: 'Pain Relief', sales: 4500 },
  { name: 'Vitamins', sales: 3800 },
  { name: 'First Aid', sales: 2900 },
  { name: 'Skincare', sales: 2400 },
  { name: 'Cold & Flu', sales: 1800 },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'John Smith', product: 'Paracetamol 500mg', amount: '$24.99', status: 'completed' },
  { id: 'ORD-002', customer: 'Sarah Johnson', product: 'Vitamin D3', amount: '$14.99', status: 'processing' },
  { id: 'ORD-003', customer: 'Mike Brown', product: 'First Aid Kit', amount: '$29.99', status: 'shipped' },
  { id: 'ORD-004', customer: 'Emily Davis', product: 'Probiotic Capsules', amount: '$32.99', status: 'pending' },
  { id: 'ORD-005', customer: 'Chris Wilson', product: 'Cold & Flu Relief', amount: '$15.99', status: 'completed' },
];

const topProducts = [
  { name: 'Vitamin D3 2000 IU', sales: 1234, revenue: '$18,499' },
  { name: 'Paracetamol 500mg', sales: 1100, revenue: '$10,989' },
  { name: 'Probiotic Capsules', sales: 890, revenue: '$29,337' },
  { name: 'Multivitamin Complex', sales: 756, revenue: '$18,893' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-success/10 text-success border-success/20';
    case 'processing':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'shipped':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'pending':
      return 'bg-muted text-muted-foreground border-border';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const AdminDashboard = () => {
  const [stats, setStats] = useState([
    {
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
      description: 'from last month',
    },
    {
      title: 'Orders',
      value: '2,350',
      change: '+15.2%',
      trend: 'up',
      icon: ShoppingCart,
      description: 'from last month',
    },
    {
      title: 'Customers',
      value: '12,234',
      change: '+5.4%',
      trend: 'up',
      icon: Users,
      description: 'from last month',
    },
    {
      title: 'Products',
      value: '573',
      change: '-2.1%',
      trend: 'down',
      icon: Package,
      description: 'from last month',
    },
  ]);
  const [revenueData, setRevenueData] = useState([
    { name: 'Jan', revenue: 4000, orders: 240 },
    { name: 'Feb', revenue: 3000, orders: 198 },
    { name: 'Mar', revenue: 5000, orders: 300 },
    { name: 'Apr', revenue: 4500, orders: 278 },
    { name: 'May', revenue: 6000, orders: 389 },
    { name: 'Jun', revenue: 5500, orders: 349 },
    { name: 'Jul', revenue: 7000, orders: 430 },
  ]);
  const [categoryData, setCategoryData] = useState([
    { name: 'Pain Relief', sales: 4500 },
    { name: 'Vitamins', sales: 3800 },
    { name: 'First Aid', sales: 2900 },
    { name: 'Skincare', sales: 2400 },
    { name: 'Cold & Flu', sales: 1800 },
  ]);
  const [recentOrders, setRecentOrders] = useState([
    { id: 'ORD-001', customer: 'John Smith', product: 'Paracetamol 500mg', amount: '$24.99', status: 'completed' },
    { id: 'ORD-002', customer: 'Sarah Johnson', product: 'Vitamin D3', amount: '$14.99', status: 'processing' },
    { id: 'ORD-003', customer: 'Mike Brown', product: 'First Aid Kit', amount: '$29.99', status: 'shipped' },
    { id: 'ORD-004', customer: 'Emily Davis', product: 'Probiotic Capsules', amount: '$32.99', status: 'pending' },
    { id: 'ORD-005', customer: 'Chris Wilson', product: 'Cold & Flu Relief', amount: '$15.99', status: 'completed' },
  ]);
  const [topProducts, setTopProducts] = useState([
    { name: 'Vitamin D3 2000 IU', sales: 1234, revenue: '$18,499' },
    { name: 'Paracetamol 500mg', sales: 1100, revenue: '$10,989' },
    { name: 'Probiotic Capsules', sales: 890, revenue: '$29,337' },
    { name: 'Multivitamin Complex', sales: 756, revenue: '$18,893' },
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [revenueRes, categoryRes, productsRes] = await Promise.all([
          analyticsAPI.getRevenueData(),
          analyticsAPI.getCategoryData(),
          analyticsAPI.getTopProducts(),
        ]);

        // For now, use the analytics data and keep some static data for stats
        setRevenueData(revenueRes.data);
        setCategoryData(categoryRes.data);
        setTopProducts(productsRes.data);
        // Stats can be derived from other data or kept static for now
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, Admin!</h1>
        <p className="text-muted-foreground">Here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-success' : 'text-destructive'
                }`}>
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the current year</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-muted-foreground" fontSize={12} />
                  <YAxis className="text-muted-foreground" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Sales */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Top performing categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis type="number" className="text-muted-foreground" fontSize={12} />
                  <YAxis dataKey="name" type="category" className="text-muted-foreground" fontSize={11} width={80} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest orders from your store</CardDescription>
            </div>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{order.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="shadow-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Products</CardTitle>
              <CardDescription>Best selling products this month</CardDescription>
            </div>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sales} sales</p>
                  </div>
                  <p className="font-semibold text-foreground">{product.revenue}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
