import { Button } from "@/components/ui/Button"
import { SplitText } from "@/components/SplitText"

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 md:py-32 px-4">

      {/* Main heading */}
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 max-w-3xl leading-tight">
        Hi, I'm{" "}

        <SplitText
          text="Abyan"
          className="text-brand-500"
        />

        <br />

        <span className="text-brand-100 mt-2 block">
          Very Junior Frontend Developer
        </span>
      </h1>

      {/* Description */}
      <p className="text-brand-100 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
        Building responsive, modern, and interactive web interfaces.
        Second-year Software Engineering student.
      </p>

      {/* CTA */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button className="bg-brand-500 hover:bg-brand-300 text-white">
          View My Projects
        </Button>

        <Button
          variant="outline"
          className="border-brand-700 text-brand-100 hover:bg-brand-500/10"
        >
          About Me
        </Button>
      </div>

    </section>
  )
}