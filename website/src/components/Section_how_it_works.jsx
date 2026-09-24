import GridItem from "./ComponentParts/GridItem";
import { Goal, FolderClosed, Handshake, CheckCircle } from "lucide-react";

const HowitworksSection = () => {
  return (
    <div
    className="h-auto flex flex-col items-center lg:flex-row lg:justify-center lg:py-15 lg:px-25"
    id="How_it_works"
    >
      <div className="flex flex-col justify-center px-4 py-4 m-4 bg-white rounded-md drop-shadow-lg lg:shadow-none lg:rounded-none lg:bg-transparent lg:w-3/4">
        <div className="pb-5" id="How_it_works_header">
          <div className="text-base text-custom-blue-400">
            Here's what I offer
          </div>
          <div className="text-4xl">How it works</div>
        </div>
        <p>
          Getting started doesn't have to be complicated. Whether you're
          choosing a university program, preparing for internships, building
          your resume, or planning your next academic step, we'll work through
          it together. The goal is simple: give you clear direction, practical
          advice, and a plan you can confidently follow.
        </p>
      </div>
      <div className="flex flex-col gap-4 px-4 py-4 h-fit lg:grid lg:grid-cols-12 lg:grid-rows-3 lg:p-5">
        <GridItem
          border={"bg-orange-100/80 lg:row-span-1 lg:col-span-12"}
          color={"text-orange-300"}
          icon={<Goal />}
          title={"Choose a goal"}
          body_text={
            "Pathway, major decision, internship / job prep, or scholarship portfolio."
          }
        />
        <GridItem
          border={"bg-green-100/80 lg:row-span-2 lg:col-span-6"}
          color={"text-green-300"}
          icon={<FolderClosed />}
          title={"Send materials"}
          body_text={
            <ul className="list-disc list-outside pl-5">
              <li>Resume (if you have one)</li>
              <li>Posting/program link</li>
              <li>Transcript (optional)</li>
              <li>Deadlines</li>
            </ul>
          }
        />
        <GridItem
          border={"bg-purple-100/80 lg:row-span-1 lg:col-span-6"}
          color={"text-purple-300"}
          icon={<Handshake />}
          title={"Meet + build"}
          body_text={
            "We rewrite, reorganize, and create a clear next-steps plan."
          }
        />
        <GridItem
          border={"bg-rose-100/80 lg:row-span-1 lg:col-span-6"}
          color={"text-rose-300"}
          icon={<CheckCircle />}
          title={"Deliverables"}
          body_text={
            "You leave with polished docs + a roadmap you can follow."
          }
        />
      </div>
    </div>
  );
};

export default HowitworksSection;
