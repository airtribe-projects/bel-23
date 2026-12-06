interface Gateway {
  processPayment(amount: number): void;
}
// BillDesk Payment Gateway
class BillDeskGateway implements Gateway{
    processPayment(amount: number): void {
      console.log(`Deducting Rs. ${amount}`);
    }
}

class RazorPayGateway {
    deductAmount(amountInPaisa: number): void {
      console.log(`Deducting Rs. ${amountInPaisa / 100}`);
    }
}

class RazorPayPaymentAdapter implements Gateway {
  private pg: RazorPayGateway;

  constructor(pg: RazorPayGateway) {
    this.pg = pg;
  }

  processPayment(processAmount: number): void {
    this.pg.deductAmount(processAmount * 100);
  }
}



export class PaymentProcessor {
  #paymentGateway: Gateway;
  constructor(paymentGateway: Gateway) {
    this.#paymentGateway = paymentGateway;
  }
  processPayment(amount: number): void {
    this.#paymentGateway.processPayment(amount);
  }
}


const pg = new BillDeskGateway();
const paymentProcessor = new PaymentProcessor(pg);
paymentProcessor.processPayment(100);


const pg1 = new RazorPayGateway();
const paymentProcessor1 = new RazorPayPaymentAdapter(pg1);
paymentProcessor1.processPayment(100);


