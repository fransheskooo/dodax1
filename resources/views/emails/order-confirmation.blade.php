@component('mail::message')
# Order Confirmation #{{ $order->order_number }}

Thank you for your purchase at **GreenLeaf Garden Store**!

## Order Summary
@component('mail::table')
| Item | Qty | Price | Total |
|------|-----|-------|-------|
@foreach($order->orderItems as $item)
| {{ $item->product_name }} | {{ $item->quantity }} | ${{ number_format($item->price, 2) }} | ${{ number_format($item->quantity * $item->price, 2) }} |
@endforeach
@endcomponent

**Subtotal**: ${{ number_format($order->subtotal, 2) }}  
**Shipping**: ${{ number_format($order->shipping_fee, 2) }}  
**Total**: **${{ number_format($order->total_amount, 2) }}**

## Shipping Details
{{ $order->shipping_name }}  
{{ $order->shipping_address }}, {{ $order->shipping_city }}

**Order Status**: {{ ucfirst($order->status) }}

Your invoice is attached.

Thanks,<br>
**GreenLeaf Garden Store** Team

@endcomponent

