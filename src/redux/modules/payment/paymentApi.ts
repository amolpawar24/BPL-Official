
import { baseApi } from "../../api/baseApi";

export interface SubmitPaymentRequest {
  registrationId: string;
  method: "upi";
  upiId: string;
  transactionReference?: string;
  proofUrl?: string;
}

export interface PaymentRecord {
  id: string;
  player_id: string;
  registration_id: string;
  amount: number;
  method: "upi";
  upi_id: string | null;
  transaction_reference: string | null;
  proof_url: string | null;
  status:
    | "pending"
    | "pending_verification"
    | "verified"
    | "rejected";
}

export interface SubmitPaymentResponse {
  success: boolean;
  message: string;
  data: PaymentRecord;
}

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitPayment: builder.mutation<
      SubmitPaymentResponse,
      SubmitPaymentRequest
    >({
      query: (body) => ({
        url: "/payments/submit",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Payment", id: "LIST" }],
    }),
  }),
});

export const { useSubmitPaymentMutation } = paymentApi;
