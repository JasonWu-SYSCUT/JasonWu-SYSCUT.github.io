import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/PortfolioPage";
import { AI4STEM } from "@/data/ai4stem";

export const Route = createFileRoute("/ai4stem")({
  component: () => <PortfolioPage version={AI4STEM} />,
});
