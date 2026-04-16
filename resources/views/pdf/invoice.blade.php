<!DOCTYPE html>
<html>
<head>
    <title>Invoice #{{ $order->order_number }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; }
        .header { text-align: center; margin-bottom: 30px; }
        .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .table th { background-color: #f2f2f2; }
        .total { font-size: 18px; font-weight: bold; text-align: right; }
    </style>
</head>
<body>
    <div class="header">
        <h1>GreenLeaf Garden Store</h1>
        <h2>Invoice #{{ $order->order_number }}</h2>
        <p>Date: {{ $order->created_at->format('Y-m-d H:i') }}</p>
    </div>

    <h3>Bill To:</h3>
    <p>{{ $order->user->name }}<br>
    {{ $order->user->email }}<br>
    {{ $order->shipping_address }}, {{ $order->shipping_city }}</p>

    <table class="table">
        <thead>
            <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order->orderItems as $item)
            <tr>
                <td>{{ $item->product_name }}</td>
                <td>{{ $item->quantity }}</td>
                <td>${{ number_format($item->price, 2) }}</td>
                <td>${{ number_format($item->quantity * $item->price, 2) }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <div class="total">
        Subtotal: ${{ number_format($order->subtotal, 2) }}<br>
        Shipping: ${{ number_format($order->shipping_fee, 2) }}<br>
        <strong>Total: ${{ number_format($order->total_amount, 2) }}</strong>
    </div>

    <p style="text-align: center; margin-top: 50px;">
        Thank you for shopping with GreenLeaf Garden Store!
    </p>
</body>
</html>

