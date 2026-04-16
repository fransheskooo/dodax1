<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Html\HtmlString;

class OrderConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public $order;

    public function __construct(Order $order)
    {
        $this->order = $order;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Order Confirmation - #' . $this->order->order_number,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.order-confirmation',
            with: [
                'order' => $this->order,
            ],
        );
    }

    public function attachments(): array
    {
        $pdfPath = storage_path('app/public/' . $this->order->invoice_path);
        
        if (file_exists($pdfPath)) {
            return [
                [
                    'file' => $pdfPath,
                    'as' => 'invoice-' . $this->order->order_number . '.pdf',
                    'mime' => 'application/pdf',
                ]
            ];
        }
        
        return [];
    }
}
?>

