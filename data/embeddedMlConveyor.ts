import type { Project } from "./projects";

const asset = "/projects/embedded-ml-conveyor-belt";

export const embeddedMlConveyor: Project = {
  slug: "embedded-ml-conveyor-belt",
  title: "Embedded ML Conveyor Belt",
  subtitle: "An onboard vision sorter for my ECE 116 final project",
  description:
    "I built a tabletop conveyor that uses a tiny camera and a model running on the board to decide what to do with each object. Blue blocks go straight through, gray blocks get diverted, and an unrecognized object can stop the belt.",
  coverImage: `${asset}/belt-in-action.webp`,
  coverAlt: "The finished benchtop conveyor during a demonstration of the sorter",
  resources: [{ label: "Read the project report (PDF)", href: `${asset}/conveyor-project-report.pdf` }],
  tags: ["XIAO ESP32-S3 Sense", "Embedded ML", "Computer Vision", "Motor Control", "3D Printing"],
  accent: "from-amber-600 to-cyan-600",
  highlights: [
    "Ran the camera and classifier on the XIAO ESP32-S3 Sense",
    "Used the classifier’s output to control two DC motors and servo diverter",
    "Tested blue and gray blocks, unfamiliar objects, and changes in lighting"
  ],
  sections: [
    {
      eyebrow: "Demo",
      title: "Watch the Sorter Run",
      body: "The full demo shows the blue block going straight, the gray block taking the side path, and the belt holding on an unfamiliar item. It also shows how I checked that holding the button doesn’t trigger repeated runs.",
      media: [{
        type: "video",
        src: `${asset}/full-conveyor-demo.mp4`,
        caption: "Full ECE 116 bench demo: sorting, rejecting, and checking the button",
        aspect: "wide"
      }]
    },
    {
      eyebrow: "Mechanical build",
      title: "Making the Belt Work on a Bench",
      body: "I designed the front and rear supports and a 150 mm tension rod in Onshape. I taped white paper into a loop and ran it over two wheels with rubber treads, each driven by a geared DC motor. A white backdrop helped keep the camera view consistent, and a servo arm swung into the lane to guide gray blocks into a side bin.",
      media: [
        { type: "image", src: `${asset}/finished.webp`, alt: "Finished conveyor with its motors, wiring, and paper backdrop", caption: "Final bench setup", fit: "contain", aspect: "poster" },
        { type: "image", src: `${asset}/prototype.webp`, alt: "Paper belt loop mounted on yellow supports in an early build", caption: "Early paper belt prototype", fit: "contain", aspect: "poster" },
        { type: "image", src: `${asset}/printing.webp`, alt: "Bambu Lab display showing a support print in progress", caption: "Printing the supports", fit: "contain", aspect: "poster" }
      ]
    },
    {
      title: "Onshape Design",
      body: "The front and rear supports hold the belt hardware, and the tension rod keeps the supports spaced apart.",
      media: [
        { type: "image", src: `${asset}/onshape.webp`, alt: "Onshape models of the front support, rear support, and tension rod", caption: "Front support, rear support, and tension rod", aspect: "panorama" }
      ]
    },
    {
      eyebrow: "Model and controls",
      title: "Turning a Prediction Into a Physical Action",
      body: "When I press the button, the belt stays stopped while the XIAO captures one frame and runs a quantized MobileNetV2 model. The motors only start if the top class is blue or gray and its score clears that class’s cutoff. In 43 live trials, the firmware commanded the expected action 35 times. Five of 23 trials with other objects or an empty belt still triggered motion, so I’d try more consistent lighting and train on more examples of clutter that resembles the gray blocks.\n\nWhat surprised me was how much I could do with one small microcontroller and a limited amount of time. The XIAO ESP32-S3 could run the model and control the sorter without sending images to a computer. If I could get that working on my bench, it’s easy to imagine how much further industrial sorting could go with better lighting, faster hardware, and more training data."
    }
  ]
};
