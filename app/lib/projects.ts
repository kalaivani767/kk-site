export type Category =
  | "Villas"
  | "Apartments"
  | "Commercial"
  | "Layout Marketing"
  | "Plots"
  | "Buildings"
  | "Residential Plots"
  | "Farm Land";
export type Approval = "RERA" | "DTCP Approval" | "Building Approval";
export type Status = "Ongoing" | "Completed" | "Upcoming";

export type Project = {
  name: string;
  location: string;
  price: string;
  image: string;
  video?: string;
  category: Category;
  status?: Status;
  approvals: Approval[];
  beds: number;
  baths: number;
  area?: string;
};

export const projects: Project[] = [
  {
    name: "Blue Crest Residence",
    location: "Krishnagiri",
    price: "₹2 Cr",
    image: "/projects/blue-crest-residence.jpg",
    category: "Buildings",
    approvals: [],
    beds: 0,
    baths: 0,
    area: "4 Portions",
  },
  {
    name: "Emerald Valley Plot",
    location: "Krishnagiri",
    price: "Price on request",
    image: "/projects/emerald-valley-plot.jpg",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Palm Grove Property",
    location: "Krishnagiri",
    price: "Price on request",
    image: "/projects/palm-grove-property.jpg",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Bannihalli Mango Farm",
    location: "Bannihalli, Kaveripattinam, Krishnagiri",
    price: "Price on request",
    image: "/videos/bannihalli-mango.jpg",
    video: "/videos/bannihalli-mango.mp4",
    category: "Farm Land",
    approvals: [],
    beds: 0,
    baths: 0,
    area: "Agriculture land with mango trees",
  },
  {
    name: "Thatrahalli Coconut Farm 1",
    location: "Thatrahalli, Kaveripattinam, Krishnagiri",
    price: "Price on request",
    image: "/videos/thatrahalli-coconut-1.jpg",
    video: "/videos/thatrahalli-coconut-1.mp4",
    category: "Farm Land",
    approvals: [],
    beds: 0,
    baths: 0,
    area: "Agriculture land with coconut trees",
  },
  {
    name: "Thatrahalli Coconut Farm 2",
    location: "Thatrahalli, Kaveripattinam, Krishnagiri",
    price: "Price on request",
    image: "/videos/thatrahalli-coconut-2.jpg",
    video: "/videos/thatrahalli-coconut-2.mp4",
    category: "Farm Land",
    approvals: [],
    beds: 0,
    baths: 0,
    area: "Agriculture land with coconut trees",
  },
  {
    name: "New Bus Stand Plot",
    location: "Near New Bus Stand, Krishnagiri Town",
    price: "Price on request",
    image: "/videos/new-bus-stand-plot.jpg",
    video: "/videos/new-bus-stand-plot.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Rayakottai Road Plot",
    location: "Near District Court, Krishnagiri Town",
    price: "Price on request",
    image: "/videos/rayakottai-road-plot.jpg",
    video: "/videos/rayakottai-road-plot.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Tiruvannamalai Bypass Plot",
    location: "Opposite Bharat Petrol Bunk, Krishnagiri",
    price: "Price on request",
    image: "/videos/tiruvannamalai-bypass-plot.jpg",
    video: "/videos/tiruvannamalai-bypass-plot.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Kathinayanapalli Plots",
    location: "Kuppam Road, Krishnagiri",
    price: "Price on request",
    image: "/videos/kathinayanapalli-plots.jpg",
    video: "/videos/kathinayanapalli-plots.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Guruvinayanapalli Plot 1",
    location: "Guruvinayanapalli, Barugur, Krishnagiri",
    price: "Price on request",
    image: "/videos/guruvinayanapalli-plot-1.jpg",
    video: "/videos/guruvinayanapalli-plot-1.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Guruvinayanapalli Plot 2",
    location: "Guruvinayanapalli, Barugur, Krishnagiri",
    price: "Price on request",
    image: "/videos/guruvinayanapalli-plot-2.jpg",
    video: "/videos/guruvinayanapalli-plot-2.mp4",
    category: "Plots",
    approvals: [],
    beds: 0,
    baths: 0,
  },
  {
    name: "Guruvinayanapalli Farm Land",
    location: "Guruvinayanapalli, Barugur, Krishnagiri",
    price: "Price on request",
    image: "/videos/guruvinayanapalli-agriculture.jpg",
    video: "/videos/guruvinayanapalli-agriculture.mp4",
    category: "Farm Land",
    approvals: [],
    beds: 0,
    baths: 0,
    area: "Agriculture land",
  },
];
