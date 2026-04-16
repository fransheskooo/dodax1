<!DOCTYPE html>
<html>
<head>
    <title>Sales Report {{ $startDate }} to {{ $endDate }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; }
        .header { text-align: center; }
        .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; }
        .table th { background-color: #f2f2f2; }
        .summary { margin: 20px 0; }
    </style>
</head>
<body>
    <div class="header">
        <h1>GreenLeaf Garden Store - Sales Report</h1>
        <p>Period: {{ $startDate }} to {{ $endDate }}</p>
    </div>

    <div class="summary">
        <p>Total Orders: {{ $orders->count() }}</p>
        <p>Total Revenue: ${{ $orders->sum('total_amount') }}</p>
    </div>

    <h3>Orders</h3>
    <table class="table">
        <thead>
            <tr>
                <th>Order #</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach($orders as $order)
            <tr>
                <td>#{{ $order->order_number }}</td>
                <td>{{ $order->created_at->format('Y-m-d') }}</td>
                <td>{{ $order->user->name }}</td>
                <td>${{ number_format($order->total_amount, 2) }}</td>
                <td>{{ ucfirst($order->status) }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>

