export interface Transaction {
    id: string;
    title: string;
    type:"income" | "expense" ;
    amount: number;
    catagory: string;
    date: Date;
}