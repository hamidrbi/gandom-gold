import Link from "../components/link";
export default function Missing() {
  return (
    <section className="wrap interior">
      <div className="page-head">
        <h1>این صفحه پیدا نشد</h1>
        <p>برای ادامه به گالری یا فروشگاه برگردید.</p>
        <div className="button-row">
          <Link className="button dark" href="/">
            خانه گندم
          </Link>
          <Link className="button" href="/shop/">
            فروشگاه
          </Link>
        </div>
      </div>
    </section>
  );
}
