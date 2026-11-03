import BookingForm from "@/components/book/BookingForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service Booking | BIGRIYO",
  description: "Book any repair services via BIGRIYO."
};

const Book = () => {
  return (
    <>
      <Ribbon name="Booking" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 md:my-12 px-4 lg:px-0">
        <Heading
          heading="BIGRIYO Service Booking"
          subHeading="Book any specialized repair and maintenance solutions via the booking form below."
        />
        <BookingForm />
      </div>
    </>
  );
};

export default Book;
