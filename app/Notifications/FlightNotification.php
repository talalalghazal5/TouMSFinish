<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class FlightNotification extends Notification
{
    use Queueable;
    protected $flight;

    /**
     * Create a new notification instance.
     */
    public function __construct($flight)
    {
        $this->flight=$flight;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    // public function toMail(object $notifiable): MailMessage
    // {
    //     return (new MailMessage)
    //         ->line('The introduction to the notification.')
    //         ->action('Notification Action', url('/'))
    //         ->line('Thank you for using our application!');
    // }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    // public function toArray(object $notifiable): array
    // {
    //     return [
    //         //
    //     ];
    // }
    public function toDatabase(object $notifiable): array
    {
        return [
           "bookingDate"=>$this->flight->bookingDate,
        "numbers"=>$this->flight->numbers,
        "total_price_flight"=>$this->flight->total_price_flight,
        "payment_status"=>$this->flight->payment_status,
        ];
    }
}
