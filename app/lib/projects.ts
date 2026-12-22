export type Category =
  | "Villas"
  | "Apartments"
  | "Commercial"
  | "Layout Marketing"
  | "Plots"
  | "Flats"
  | "Residential Plots"
  | "Farm Land";
export type Approval = "RERA" | "DTCP Approval" | "Building Approval";
export type Status = "Ongoing" | "Completed" | "Upcoming";

export type Project = {
  name: string;
  location: string;
  price: string;
  image: string;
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
    category: "Flats",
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
];
