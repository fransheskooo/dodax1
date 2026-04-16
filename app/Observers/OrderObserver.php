<?php

namespace App\Observers;

use App\Models\Order;
use App\Mail\OrderConfirmationMail;
use App\Services\PdfService;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class OrderObserver
{
    protected $pdfService;

    public function __construct(PdfService $pdfService = null)
    {
        $this->pdfService = $pdfService ?? new PdfService();
    }

    /**
     * Handle the Order "created" event.
     */
    public function created(Order $order): void
    {
        // Send confirmation email
        Mail::to($order->user->email)->send(new OrderConfirmationMail($order));
        
        // Generate and store PDF invoice
        $pdfPath = $this->pdfService->generateInvoice($order);
        $order->update(['invoice_path' => $pdfPath]);
    }
}
?>

