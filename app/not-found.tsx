import Link from "next/link";
import Head from "@/components/Head";
export default function NotFound() {
  return (
    <div className="gutter" style={{ paddingBottom: 80 }}>
      <Head label="404" title="Not in the replay buffer." lede="This page doesn’t exist. The agent explored, found nothing, and got a reward of zero.">
        <div style={{ marginTop: 28 }}><Link className="btn btn-primary" href="/">Go home</Link></div>
      </Head>
    </div>
  );
}
