import dr_zaidi from "../assets/dr_zaidi.png";

const InstructorSection = () => {
  return (
    <div
      className="flex flex-col items-center lg:bg-custom-blue-100/50 px-4 py-4 my-4 w-full lg:items-stretch lg:justify-center lg:px-25 lg:flex-row lg:py-15"
      id="meet_instructor"
    >
      <div className="order-2 flex flex-col overflow-hidden bg-custom-white-100 drop-shadow-xl/10 w-full p-4 rounded-b-xl lg:rounded-tl-2xl lg:rounded-bl-2xl lg:order-1 lg:w-8/12 lg:p-10">
        <span className=" lg:self-center">
          <div className="text-3xl lg:text-4xl pb-4">Meet your Instructor</div>
          <p>
            I've spent more than twenty years in academia, and what has stayed
            with me throughout is a simple belief: research should serve
            people, not just publications. My work examines migration, race,
            Islamophobia, gender, and systemic inequality, and it has been
            supported by several SSHRC grants — support I've never taken for
            granted.
          </p>
          <p>
            I've always believed that rigorous data and genuine human insight
            aren't opposites; the best answers usually come from both. That
            conviction shaped a book I wrote on the subject, which you're
            welcome to look into.{" "}
            <a className="text-custom-blue-500" href="https://www.amazon.ca/Guide-Statistical-Tests-Interpretations-SPSS/dp/1032102101">
              (Here's a link to my book!)
            </a>{" "}
            It has also guided the partnerships I've built with governments,
            school boards, and community organizations — relationships
            grounded in real, measurable impact rather than good intentions
            alone.
          </p>
          <p>
            Serving on tenure committees, academic appeals boards, and
            national SSHRC panels has taught me a great deal about what
            genuinely helps people succeed — and what quietly holds them back.
            Career Studio 101 is where I put that experience to direct use:
            practical coaching built on clear guidance, strong writing, and a
            real sense of confidence in your own path forward.
          </p>
        </span>
      </div>
      <div className="h-80 w-full lg:h-full lg:order-2 lg:drop-shadow-xl/10 lg:w-4/12">
        <img
          src={dr_zaidi}
          className="order-1 object-cover rounded-t-xl lg:object-center h-full w-full lg:object-contain lg:rounded-tr-2xl lg:rounded-br-2xl"
        />
      </div>
    </div>
  );
};

export default InstructorSection;
