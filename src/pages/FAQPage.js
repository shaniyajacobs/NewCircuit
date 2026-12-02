import React, { useState } from 'react';
import NavBar from '../components/Navbar/NavBar';
import Footer from '../components/Footer';
import styles from '../components/FAQ/FAQPage.module.css';

const gradients = [
  'radial-gradient(50% 50% at 50% 50%, #B0EEFF 0%, #E7E9FF 100%)',
  'radial-gradient(50% 50% at 50% 50%, #B4FFF2 0%, #E1FFD6 100%)',
  'radial-gradient(50% 50% at 50% 50%, #8EFF7A 0%, #D7FFF8 100%)',
];

const boxTitles = [
  'General Questions',
  'How it works',
  'Pricing',
];

const questions = [
  // General Questions
  [
    'Do I have to be in the exact age range to join an event?',
    'Do I have to live in the exact city where the event is hosted?',
    'Who can join Circuit events?',
    'Do I need special equipment?',
    'How do I know Circuit is safe?',
    'What happens if I don’t get any sparks?'
  ],
  // How it works
  [
    'How do Circuit events run?',
    'How do sparks work?',
    'Will there be a host at the event?',
    'What happens if my event doesn’t fill up?',
    'What should I expect at a Circuit event?'
  ],
  // Pricing
  [
    'How much do Circuit events cost?',
    'Do you offer refunds?',
    'Are there any hidden fees?',
    'Do I have to pay extra to message my sparks?',
    'Are food and drinks included?'
  ],
];

const answers = [
  // General Questions answers
  [
    'Our events are organized by age groups to help bring together singles who are in similar stages of life. While we encourage participants to choose the age group that best fits them, our ranges are flexible. If you feel another age group is a better fit, you’re welcome to join that event!',
    'Not necessarily! Events are organized by city so participants can meet locally, but if you’re willing to travel, you can join an event in a nearby city. For example, someone from San Diego can register for a Los Angeles event.',
    'Circuit is open to singles ages 25–60 who are looking for intentional, face-to-face connections.',
    'You\'ll just need a smartphone with internet access and enough battery to get through the event. Your phone will guide you through the experience with round pairings, prompts, and instructions. We recommend arriving with your phone fully charged!',
    'Circuit events are designed to create a respectful and welcoming environment for everyone. Although events are hostless, remote Circuit support will be available throughout the experience if you need assistance. We also encourage participants to follow our community guidelines and use good judgment when sharing personal information or making plans outside of Circuit events.',
    'Don\'t worry, even the best connections take time. Every speed date is a new connection, even if it doesn\'t turn into a mutual spark. After the event, you\'ll select up to three people you\'d like to stay in touch with. If someone selects you too, you\'ll have a spark! And even if you don\'t receive any mutual sparks, you\'ve still had the chance to meet new people, enjoy great conversations, and put yourself out there. There\'s always another Circuit event around the corner!'
  ],
  // How it works answers
  [
    'Most events last between 1.5- 2 hours and include between 6- 9 short, one-on-one conversations. Each round typically lasts six minutes, with breaks in between. Instead of an in-person host leading the rounds, your phone will guide you through the experience with your pairings, prompts, and instructions. Remote Circuit support will be available throughout the event if you need help.',
    'After the event, you\'ll have the opportunity to select up to three people you\'d like to stay in touch with and get to know better. If someone you select also selects you, it\'s a spark! You\'ll both be notified, and messaging will unlock through Circuit.',
    'Circuit speed dating events are designed to be hostless, so there won\'t be an in-person host leading the rounds. Your phone will provide your round pairings, conversation prompts, and instructions to keep everything running smoothly. Remote Circuit support will be available throughout the event if you need assistance.',
    'We aim to maintain a balanced number of participants so everyone has a meaningful experience. If registration doesn\'t meet our minimum attendance or balance requirements, Circuit may reschedule or cancel the event. If that happens, we\'ll notify you and provide the applicable ticket transfer or refund options.',
    'Come ready to meet new people and enjoy a series of face-to-face conversations! Once you arrive, you\'ll use your phone to follow your assigned pairings and prompts throughout the event. There\'s no need to plan your conversations in advance. Just bring an open mind, a charged phone, and a willingness to connect.'
  ],
  // Pricing answers
  [
    'Ticket prices vary depending on the event, venue, and experience. You\'ll find the price listed on each event page before checkout. Your ticket includes admission to the event and access to Circuit\'s connection selection and messaging features if your selections are mutual.',
    'Tickets are generally non-refundable. If you cancel within 48 hours of the event, a credit may be applied toward a future event in accordance with our cancellation policy. If Circuit reschedules an event, your ticket will transfer to the new date or you can request a refund.',
    'Nope! Your ticket price covers admission to the event and the experience outlined in the event listing. Any additional purchases, such as food or drinks, are separate.',
    'Not at all. Messaging with your sparks is included in your ticket price. Once you and another attendee select each other, you can start messaging through Circuit.',
    'Food and drinks are not included in your ticket price. As a courtesy to our venue partners, we ask that each attendee purchase at least one drink during the event. You\'re welcome to purchase additional food or drinks directly from the venue!'
  ],
];

function PlusIcon() {
  return (
    <svg width="28" height="44" viewBox="0 0 28 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 22H26" stroke="#444509" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 34L14 10" stroke="#444509" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="28" height="44" viewBox="0 0 28 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 22H26" stroke="#444509" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const FAQBox = ({ gradient, title, questions, answers }) => {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section className={styles.faqBox} style={{ background: gradient }}>
      <h2 className={styles.faqBoxTitle}>{title}</h2>
      <div className={styles.faqBoxList}>
        {questions.map((q, i) => (
          <div key={i} className={styles.faqItem}>
            <button
              className={styles.faqQuestionRow}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${title}-${i}`}
            >
              <span className={styles.faqQ}>{q}</span>
              <span className={styles.faqPlusMinus}>{openIndex === i ? <MinusIcon /> : <PlusIcon />}</span>
            </button>
            <div
              id={`faq-answer-${title}-${i}`}
              className={
                openIndex === i
                  ? styles.faqAnswerOpen
                  : styles.faqAnswerClosed
              }
            >
              <div className={styles.faqAnswerText}>{answers[i]}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FAQPage = () => {
  return (
    <>
      <NavBar />
      <main className={styles.faqPageBg}>
        <h1 className={styles.faqTitle}>Frequently Asked Questions</h1>
        <div className={styles.faqBoxes}>
          {gradients.map((gradient, idx) => (
            <FAQBox
              key={idx}
              gradient={gradient}
              title={boxTitles[idx]}
              questions={questions[idx]}
              answers={answers[idx]}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default FAQPage;