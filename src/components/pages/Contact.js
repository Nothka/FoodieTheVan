import React from 'react';
import Footer from '../Footer';
import { ORDER_URL } from '../../restaurant';

export default function Contact() {
  return (
    <>
      <main className="contact-demo">
        <h1>Contact the restaurant</h1>
        <p>This portfolio concept doesn’t send messages. Use the restaurant’s listing for current contact and ordering options.</p>
        <a href={ORDER_URL}>Find Foodie The Van on Wolt</a>
      </main>
      <Footer />
    </>
  );
}
