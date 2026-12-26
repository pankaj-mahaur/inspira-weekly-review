import type { Activity, Statement } from "@/lib/types";

type SampleApplication = {
  studentId: number;
  statement?: Omit<Statement, "studentId">;
  activities: Omit<Activity, "id" | "studentId">[];
};

const mayaDraft = `I am a medical assistant in a community clinic in Austin. I have worked there since I finished college. I take vital signs, I give injections and I prepare the rooms. I also help patients fill in their forms. On most days we see about forty patients.

My job has taught me many skills. I learned to take blood pressure by hand. I learned to draw blood. I learned to use the clinic's record system and to order supplies. I also learned to work in a team of doctors, nurses and front desk staff. When the clinic is busy, I stay calm and help where I am needed.

Many of our patients speak Spanish or Vietnamese. One afternoon our interpreter was sick and a patient could not explain her pain. I called an interpreter by phone and stayed with her until the doctor came. This showed me that communication is important in medicine.

Before the clinic I taught classical dance to children for six years. Dance taught me discipline, patience and how to explain a hard thing in small steps. I believe these are important skills for a doctor too.

I want to become a doctor because I like science and I like to help people. I want to work in primary care in Texas, where there are not enough doctors. My experience has prepared me for medical school, and I am ready for the challenge.`;

const hannahDraft = `The cells were supposed to die. For eleven weeks I had given them the drug our whole project was built on, and for eleven weeks I had counted what was left. On the last Friday in October there was more left than on the day I started. I counted again. Then I counted the plate next to it, because I was sure I had mixed them up.

I had not. My mentor looked at the numbers for a long time and said, "Good. Now we have a question." I was nineteen, and I had thought that research was a way to get answers. It took me a year to understand what she meant. A few cells had survived because they were different from the start, and by killing all the others we had given them room to grow. That is also what happens in patients whose cancer comes back.

I knew one of those patients. Not from the lab. On Sunday mornings I played the violin on the oncology floor of the hospital across the street, in a hallway between two rows of rooms. Mr. Albrecht always asked for the slow movements. He was a retired bus driver, and he liked to know how things worked, so between two pieces I told him about my cells. He listened, and then he said, "So mine are the stubborn ones." His cancer had come back that spring, eight months after a scan that had shown nothing.

I did not know what to say, so I told him the truth, that we did not know yet why some cells are stubborn, and that I spent my weekdays trying to find out. The next Sunday he had a list of questions. Were they stubborn before the medicine, or did the medicine make them so? Could you find them early? Would I be the one to tell him? I took his first question back to the lab. It was a better question than ours.

We changed the project because of what the plates showed, not because of him, but I have never been able to keep the two apart. We looked at cells from before the treatment and found the same small group, already there, one in a few thousand. That result became one figure in a paper with nine authors. My name is the sixth. I printed the figure and brought it to the hospital, and I explained it to him the way I had practiced, with a drawing of a bus on which one passenger does not get off. He kept the drawing on the window. He died in March, before the paper came out.

I have asked myself whether I want to be the person at the bench or the person in the room. For a long time I thought I had to choose. What I learned from those years is that each made me better at the other. The lab taught me to say "I do not know yet" and to mean the last word. The hallway taught me who is waiting while we find out. When an experiment fails now, I think of a man with a list of questions, and I write down the next one.

I am not in a hurry to have answers. Training to be both a physician and a scientist takes many years, and I have met enough people on that road to know that most of the work is quiet and much of it fails. I have spent three years on experiments that mostly did not work, and I still walk to the lab faster than I walk home. I would like to spend my life on the stubborn cells, and on Sunday mornings I would like to know the names of the people who carry them.`;

const chloeDraft = `"Why not stay in nursing?" My aunt asked me first, at Thanksgiving. Then a charge nurse asked, then two professors, and then a patient who was waiting for a liver and had time to think about other people's plans. It is a fair question. I have worked as a nursing assistant on a transplant floor for two years, and the best people I know there are nurses.

The honest answer starts with a night in February. A woman in her fifties had received a kidney six days before. At two in the morning she told me that her new kidney felt "loud." It was not a word on any of our lists. Her numbers were fine. I told her nurse, and the nurse came at once, listened to her, and called the surgeon. I stood at the door and watched what the surgeon did with that word. She sat down. She asked what loud meant. Then she put her hand on the place, asked for an ultrasound, and explained to the patient what she was looking for while they waited. There was a small clot. At four o'clock they were in the operating room, and at noon the kidney was working again.

The nurse was the reason it was found in time. I want to be clear about that, because people sometimes expect me to say that nurses only follow orders. They do not. But I went home that morning thinking about the question the surgeon had asked, and about what she knew that let her turn an odd word into a picture of a blood vessel. I wanted to know it too. I wanted to be the one who has to decide what the word means, and who has to live with the answer.

Since then I have asked our surgeons if I can watch, and I have stood in the corner of the operating room eleven times. I have read about every operation the night before. I have also learned what I do not want to lose. From nurses I learned to look at a face before I look at a screen, to warm my hands, and to say what I am going to do before I do it.

So I tell my aunt that I am not leaving nursing because it is too small. I am leaving because it showed me a question that I want to spend my life on.

I know that surgery is a long road. I know that there will be nights without sleep. I know that I will make mistakes and that I will have to learn from them. I also know that I will have to work hard in medical school. But I am ready to work hard. I have always worked hard, since my first job when I was sixteen. I have learned that with hard work and a good team everything is possible. I look forward to this road and to everything that I will learn on it.`;

const leilaDraft = `My mother keeps a plastic bag with every medicine we were ever given. When we came to this country I was nine, and I was the one who read the labels. I read them wrong more than once.

At the refugee health center I now interpret for Arabic-speaking families. Last winter a father asked me at the pharmacy counter whether "once daily" meant that he could give his son the medicine only one time and then never again. He was embarrassed to ask the pharmacist. I thought of the plastic bag. We drew a sun and seven boxes on the paper bag, and he folded it and put it into his coat like a letter.

There was also a grandmother who sang to the nurse. There was a boy who would only speak to me about football. There was a pregnant woman who had walked for two hours because she did not know which bus to take. There was a doctor who had been a doctor in Aleppo and who now cleaned our rooms at night, and who once corrected my Arabic word for kidney.

In my second year at college I also volunteered in an emergency department, and there I saw a man who had waited for three days with a broken wrist because he was afraid of the bill. And in the summer I helped at a vaccination day, where a girl asked me if the needle could understand her.

All of these people showed me that health care begins with being understood. I want to be a doctor who asks again when somebody nods too quickly.`;

const emilyDraft = `The first message came from a fourteen-year-old. "Can asthma make you sad?" she wrote. "My inhaler works but I am still tired of it." I read it on the bus and missed my stop.

I had started the podcast four months before, in the closet of my dorm room, because the coats made the sound better. I was a public health student with a borrowed microphone, and my plan was to explain one health topic a week to people in middle school. I explained vaccines. I explained sleep. I had a list of thirty topics. I had not planned for anybody to write back.

I did not know how to answer her. I knew what happens in the airways during an attack, and I had even made a joke about it in episode six. But she had not asked about her airways. So I did what I should have done from the start and asked somebody who knew more than I did. Dr. Amoah runs the asthma clinic at the children's hospital, and she let me sit in her waiting room for an afternoon, with the permission of the families, and just listen.

What I heard there was not in my list of thirty topics. A boy hid his inhaler because it was pink. Two sisters had made a deal about who was allowed to cough at night. A mother said that she had understood the doctor perfectly until she got home. Dr. Amoah heard these things too, and I saw what she did with them. She found a blue inhaler. She wrote the plan for the night on a card for the refrigerator, in the mother's words and not in her own. It took four extra minutes. I counted.

After that the podcast changed. I stopped explaining and started asking. Every episode now begins with a question from a listener, and before I record the answer, a doctor or a nurse checks it and two teenagers tell me where I sound like a teacher. The girl with the asthma was the first of them. She is sixteen now. She crosses out my long words, and next to one paragraph she once wrote, "You are saying this so that you feel better, not me." She was right. I have thought about that sentence more than about any grade I ever got.

About nine hundred people listen to each episode now. It is not a big number for a podcast, but it is more teenagers than fit into the waiting room in a year. Still, the part I look forward to is not the recording. It is Thursday afternoon, when I am back at the clinic as a volunteer, and a child who has been silent for the whole visit suddenly says the one thing that matters, usually to the floor. I have learned to leave a little silence for it. On the podcast I would have to cut that silence out. In the room it is the most useful thing I have.

That is the reason I want to be a pediatrician and not only a person with a microphone. I can tell nine hundred people that asthma can make you sad. I cannot listen to their lungs, or change the medicine that is not working, or notice that the inhaler is still full when it should be empty. I have reached the end of what I can do with explaining, and I would like to be able to do the next part.

I would also like to do it here. I grew up an hour from Seattle, in a town where the nearest pediatrician is a drive over a mountain pass that closes in the snow. Some of my listeners live on the far side of it. When they write to me in January, they do not write that they are sad. They write that the road is closed.

I have answered the first question by now. Yes, asthma can make you sad, and it is all right to be tired of something that works. It took me two years, a waiting room and a girl with a red pen to find those words. I am looking forward to the questions I cannot answer yet.`;

/** Only writing students. The others have not started yet, or have already applied. */
export const sampleApplications: SampleApplication[] = [
  {
    studentId: 9,
    statement: {
      draft: 1,
      status: "In progress",
      text: mayaDraft,
      feedback: "This is a list of duties. Open with the afternoon without the interpreter and stay there. How did it feel?",
    },
    activities: [
      { title: "Medical assistant, community clinic", status: "In progress", isMostMeaningful: 1, text: "I take vital signs, give injections and prepare the rooms for about forty patients a day.", feedback: "What changed for a patient because you were there?" },
      { title: "Classical dance teacher", status: "Ready", isMostMeaningful: 1, text: "Taught Bharatanatyam to children aged 6 to 12 for six years. Started a free class for families who could not pay. It grew from 4 to 19 children, and three of them now teach the youngest group.", feedback: null },
      { title: "Research assistant, sleep lab", status: "In progress", isMostMeaningful: 0, text: "Entered data and cleaned the equipment.", feedback: "Say what the study found." },
      { title: "Food pantry volunteer", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
      { title: "Shadowing in family medicine", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
      { title: "Biology tutor", status: "Ready", isMostMeaningful: 0, text: "Met with two first-year students every week for a year. Both had failed the first exam, and both passed the course.", feedback: null },
    ],
  },
  {
    studentId: 10,
    statement: {
      draft: 3,
      status: "Ready",
      text: hannahDraft,
      feedback: "Strong and clear. Please leave it as it is.",
    },
    activities: [
      { title: "Cancer research lab", status: "Ready", isMostMeaningful: 1, text: "Studied why a few cancer cells survive treatment. Found that they are already there before it starts, about one in a few thousand. Sixth author on a paper with nine authors.", feedback: null },
      { title: "Violin on the oncology floor", status: "In progress", isMostMeaningful: 1, text: "Played for patients on Sunday mornings.", feedback: "Very short. Who listened, and what did you learn from them?" },
      { title: "University orchestra", status: "In progress", isMostMeaningful: 0, text: "My duties in the orchestra were many. I was responsible for the seating plan of the violins, for the sheet music of the violins, for the emails to the violins and for the snacks. I was responsible for booking the rehearsal room, which had to be done two weeks before each rehearsal, and for returning the key. I was responsible for counting the chairs. In my third year I was also responsible for the seating plan of the violas. Before each concert I was responsible for checking that everybody had arrived, that everybody had a stand and that everybody had a light on the stand. After each concert I was responsible for collecting the lights. I did all of this for three years, and I was never late with any of these duties.", feedback: "Outcomes, not duties. What was better after your three years?" },
      { title: "Hospital volunteer, patient transport", status: "In progress", isMostMeaningful: 0, text: "Took patients in wheelchairs to their appointments.", feedback: "Outcomes, not duties." },
      { title: "Research prize for undergraduates", status: "Ready", isMostMeaningful: 0, text: "Given to two students each year for a talk about their own research.", feedback: null },
    ],
  },
  {
    studentId: 11,
    activities: [
      { title: "High school chemistry teacher", status: "In progress", isMostMeaningful: 1, text: "I teach five classes. Last year I started a Saturday lab for students who were about to fail. 14 of 17 passed.", feedback: "Great. Add one student's story, without the name." },
      { title: "Track coach", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
    ],
  },
  {
    studentId: 12,
    statement: {
      draft: 2,
      status: "In progress",
      text: chloeDraft,
      feedback: "The nursing answer works now. Shorten the ending: cut the last paragraph and stop at the question.",
    },
    activities: [
      { title: "Nursing assistant, transplant floor", status: "Ready", isMostMeaningful: 1, text: "Two years of night shifts with patients before and after a transplant. Wrote a one-page guide for new assistants on what patients say when something is wrong. The floor still uses it.", feedback: null },
      { title: "Shadowing in the operating room", status: "Ready", isMostMeaningful: 0, text: "Watched eleven operations with three transplant surgeons and read about each one the night before.", feedback: null },
      { title: "Blood drive organizer", status: "In progress", isMostMeaningful: 0, text: "Organized two blood drives on campus.", feedback: "How many people came?" },
    ],
  },
  {
    studentId: 13,
    statement: {
      draft: 1,
      status: "In progress",
      text: leilaDraft,
      feedback: "Too many stories. Keep the father at the pharmacy and cut the others. The voice is good.",
    },
    activities: [],
  },
  {
    studentId: 14,
    activities: [
      { title: "Hospital volunteer", status: "In progress", isMostMeaningful: 0, text: "Helped visitors find the right floor.", feedback: null },
      { title: "Chess club president", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
      { title: "Lab course assistant", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
    ],
  },
  {
    studentId: 15,
    statement: {
      draft: 1,
      status: "In progress",
      text: null,
      feedback: "Read together in the session. Her family story belongs in the first paragraph.",
    },
    activities: [
      { title: "Full-time EMT in Miami", status: "Ready", isMostMeaningful: 1, text: "A year on an ambulance, mostly at night. Trained two new colleagues. Asked for a second Spanish phrase card for chest pain, which every car now carries.", feedback: null },
      { title: "First-generation student mentor", status: "Ready", isMostMeaningful: 1, text: "Met every week with four students who were the first in their family at college. All four came back for the second year.", feedback: null },
      { title: "Caring for my grandmother", status: "In progress", isMostMeaningful: 0, text: "I organized her medicines and went with her to the doctor.", feedback: "This can be a most meaningful one. Write more." },
      { title: "Free clinic volunteer", status: "In progress", isMostMeaningful: 0, text: null, feedback: null },
      { title: "Beach cleanup", status: "Ready", isMostMeaningful: 0, text: "Joined a cleanup on the first Saturday of each month for two years.", feedback: null },
    ],
  },
  {
    studentId: 16,
    activities: [
      { title: "Scheduling tool for a free clinic", status: "Ready", isMostMeaningful: 1, text: "Built a simple tool that sends patients a text message the day before their visit. Missed visits went down from one in four to one in ten.", feedback: null },
    ],
  },
  {
    studentId: 17,
    statement: { draft: 3, status: "In progress", text: emilyDraft, feedback: null },
    activities: [
      { title: "Youth health podcast", status: "In progress", isMostMeaningful: 1, text: "I record a health podcast for teenagers. Every episode answers a question from a listener.", feedback: "Say how many people listen, and what changed for one of them." },
      { title: "Asthma clinic volunteer", status: "Ready", isMostMeaningful: 1, text: "Every Thursday afternoon with children who wait for their visit. Made a card with the plan for the night in the family's own words. The clinic now gives it to every new family.", feedback: null },
      { title: "Chemistry study group leader", status: "Ready", isMostMeaningful: 0, text: "Led a weekly group of twelve students for two semesters.", feedback: null },
    ],
  },
];
