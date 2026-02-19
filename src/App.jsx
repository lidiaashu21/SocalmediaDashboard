import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import FeedPage from "./features/FeedPage";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<FeedPage />} />
      </Routes>
    </Layout>
  );
}
