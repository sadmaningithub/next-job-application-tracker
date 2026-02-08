import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"


export default function Home() {
  return <div className="flex flex-col min-h-screen bg-white">
    <main className="flex-1">
      {/* Hero section */}
      <section className="container mz-auto px-4 py-32">

        <div className="mx-auto max-w-4xl text-center">

          <h1 className="text-black mb-6 text-6xl font-bold">A better way to track your job application.
          </h1>

          <p className="text-gray-700 mb-10 text-xl">Capture, organize, and manage your job search in one place.
          </p>

          <div className="flex flex-col items-center gap-4">

            <Link href="/sign-up">
              <Button size="lg" className="h-12 px-8 text-lg font-medium">
                Start for free <ArrowRight className="ml-2" />
              </Button>
            </Link>

            <p className="text-sm text-gray-700">Free forever. No credit card required</p>

          </div>

        </div>

      </section>
      {/* hero images section with tabs */}

      <section className="border-t bg-white py-16">
        <div className="container mx-auto px-4">

          <div className="mx-auto max-w-6xl">
            {/* tabs */}
            <div className="flex gap-2 justify-center mb-8">
              <Button>
                Organize Applications
              </Button>
              <Button>
                Get Hired
              </Button>
              <Button>
                Manage Boards
              </Button>
            </div>

            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">

              <Image src="/hero-images/hero2.png" alt="something" width={1200} height={800} />
              <Image src="/hero-images/hero2.png" alt="" width={1200} height={800} />
              <Image src="/hero-images/hero3.png" alt="" width={1200} height={800} />

            </div>

          </div>

        </div >
      </section>
    </main>

  </div>
}
