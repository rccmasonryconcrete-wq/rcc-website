import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useRoute } from "wouter";

const FALLBACK_GOOGLE_URL =
  "https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D";

export default function ReviewLanding() {
  const [, params] = useRoute<{ token: string }>("/review/:token");
  const token = params?.token || "";
  const [firstName, setFirstName] = useState("");
  const [jobType, setJobType] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [valid, setValid] = useState(true);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetch(`/api/review-requests/${encodeURIComponent(token)}`)
      .then(async (res) => {
        if (!res.ok) {
          if (!cancelled) {
            setValid(false);
            setLoaded(true);
          }
          return;
        }
        const data = await res.json();
        if (cancelled) return;
        setFirstName(data.firstName || "");
        setJobType(data.jobType || "");
        setValid(true);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) {
          setValid(false);
          setLoaded(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const goHref = valid && token ? `/review/${token}/go` : FALLBACK_GOOGLE_URL;
  const greeting = firstName ? `Thank you, ${firstName}!` : "Thank you!";

  return (
    <div
      className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-12"
      data-testid="page-review-landing"
    >
      <div className="w-full max-w-md text-center">
        <img
          src="/images/rcc_logo.webp"
          alt="RCC Masonry & Concrete"
          className="h-16 mx-auto mb-6"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />

        <h1
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900"
          style={{ fontFamily: "Montserrat, sans-serif" }}
          data-testid="text-review-greeting"
        >
          {greeting}
        </h1>

        <div
          className="flex justify-center gap-1 mt-5 mb-5 text-4xl text-yellow-400"
          aria-label="5 star rating"
          data-testid="display-stars"
        >
          <Star className="h-[1em] w-[1em] fill-current" /><Star className="h-[1em] w-[1em] fill-current" /><Star className="h-[1em] w-[1em] fill-current" /><Star className="h-[1em] w-[1em] fill-current" /><Star className="h-[1em] w-[1em] fill-current" />
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-3">
          {jobType
            ? `We loved working with you on your ${jobType} project.`
            : "We loved working with you."}
        </p>
        <p className="text-gray-600 mb-8">
          As a newer local business, an honest Google review from you makes a real
          difference. It takes about 60 seconds.
        </p>

        <a
          href={goHref}
          target="_blank"
          rel="noreferrer"
          className="inline-block w-full sm:w-auto px-8 py-4 rounded-md text-white font-bold text-lg shadow-md hover:opacity-95 transition"
          style={{ backgroundColor: "#9e1b22", fontFamily: "Montserrat, sans-serif" }}
          data-testid="button-leave-google-review"
        >
          Leave a Google Review
        </a>

        {loaded && !valid && (
          <p className="mt-6 text-sm text-gray-500" data-testid="text-invalid-token">
            This review link is no longer valid, but you can still leave a Google review using the button above.
          </p>
        )}

        <p className="mt-10 text-sm text-gray-500">
          RCC Masonry &amp; Concrete &middot; (224) 441-5284
        </p>
      </div>
    </div>
  );
}
