import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { RootState, AppDispatch } from "@/store";
import { format } from "date-fns";

const OrderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { currentOrder, isLoading, error } = useSelector((state: RootState) => state.orders);
  const { user } = useSelector((state: RootState) => state.auth);

  // TODO: Implement getOrderDetails and payOrder thunk actions
  // useEffect(() => {
  //   if (id) {
  //     dispatch(getOrderDetails(id));
  //   }
  // }, [dispatch, id]);

  const handlePayOrder = async () => {
    // TODO: Implement payOrder functionality
    // if (currentOrder && id) {
    //   try {
    //     await dispatch(payOrder(id)).unwrap();
    //     dispatch(getOrderDetails(id)); // Refresh order details
    //   } catch (error) {
    //     console.error("Payment failed:", error);
    //   }
    // }
    console.log("Payment functionality not yet implemented");
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-gray-200 rounded mb-4"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !currentOrder) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Alert>
            <AlertDescription>
              {error || "Order not found"}
            </AlertDescription>
          </Alert>
          <Button onClick={() => navigate("/orders")} className="mt-4">
            Back to Orders
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" onClick={() => navigate("/orders")} className="mb-4">
            ← Back to Orders
          </Button>
          <h1 className="text-3xl font-bold">Order #{currentOrder._id}</h1>
          <p className="text-gray-600">
            Placed on {format(new Date(currentOrder.createdAt), "PPP")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentOrder.orderItems.map((item) => (
                    <div key={item.product} className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ${(item.quantity * item.price).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">{currentOrder.user.name}</p>
                  <p>{currentOrder.shippingAddress.address}</p>
                  <p>
                    {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.postalCode}
                  </p>
                  <p>{currentOrder.shippingAddress.country}</p>
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Payment Method:</span>
                    <span>{currentOrder.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Status:</span>
                    <Badge variant={currentOrder.isPaid ? "default" : "destructive"}>
                      {currentOrder.isPaid ? "Paid" : "Not Paid"}
                    </Badge>
                  </div>
                  {currentOrder.isPaid && currentOrder.paidAt && (
                    <div className="flex justify-between">
                      <span>Paid At:</span>
                      <span>{format(new Date(currentOrder.paidAt), "PPP 'at' p")}</span>
                    </div>
                  )}
                  {!currentOrder.isPaid && (
                    <Button onClick={handlePayOrder} className="w-full">
                      Pay Now
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Items:</span>
                  <span>${currentOrder.itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>${currentOrder.shippingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax:</span>
                  <span>${currentOrder.taxPrice.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total:</span>
                  <span>${currentOrder.totalPrice.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Order Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Order Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Order Placed:</span>
                    <Badge variant="default">Completed</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Payment:</span>
                    <Badge variant={currentOrder.isPaid ? "default" : "destructive"}>
                      {currentOrder.isPaid ? "Completed" : "Pending"}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Shipping:</span>
                    <Badge variant={currentOrder.isDelivered ? "default" : "secondary"}>
                      {currentOrder.isDelivered ? "Delivered" : "Processing"}
                    </Badge>
                  </div>
                  {currentOrder.isDelivered && currentOrder.deliveredAt && (
                    <div className="flex justify-between">
                      <span>Delivered At:</span>
                      <span className="text-sm">
                        {format(new Date(currentOrder.deliveredAt), "PPP 'at' p")}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;