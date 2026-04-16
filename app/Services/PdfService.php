<?php

namespace App\Services;

use App\Models\Order;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Storage;

class PdfService
{
    public function generateInvoice(Order $order): string
    {
        $pdf = Pdf::loadView('pdf.invoice', compact('order'));
        
        $fileName = 'invoices/order-' . $order->order_number . '.pdf';
        $path = 'public/' . $fileName;
        
        Storage::put($path, $pdf->output());
        
        return $path;
    }

    public function generateSalesReport($startDate, $endDate): string
    {
        $orders = \App\Models\Order::whereBetween('created_at', [$startDate, $endDate])
                                  ->where('status', 'completed')
                                  ->with('user', 'orderItems.product')
                                  ->get();
        
        $pdf = Pdf::loadView('pdf.sales-report', compact('orders', 'startDate', 'endDate'));
        
        $fileName = 'reports/sales-' . date('Y-m-d') . '.pdf';
        $path = 'public/' . $fileName;
        
        Storage::put($path, $pdf->output());
        
        return Storage::url($path);
    }
}
?>

