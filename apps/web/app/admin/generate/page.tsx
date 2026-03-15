import GenerateClient from "./GenerateClient";
 
export const metadata = {
  title: "Generate Blog Post | Conninter Admin",
  robots: { index: false, follow: false },
};
 
export default function GeneratePage() {
  return <GenerateClient />;
}
