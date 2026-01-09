import "./Book.css";

const Book = () => {
  return (
    <section className="book">
      <div className="book-container">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/6/6f/How_to_Talk_to_Your_Cat_About_Gun_Safety_cover.jpg"
          alt="Book cover"
        />

        <div className="book-content">
          <h2>
            How to Talk to Your Cat
            <br />
            About Gun Safety
          </h2>

          <p className="intro">
            Do you love your cat? Well, no self-respecting cat mom or dad
            would let their baby grow up without a solid grounding in
            gun safety.
          </p>

          <p>
            Not only does this resource cover gun safety, which can be at
            times a difficult subject to breach with your kittens, it
            also covers abstinence, drugs, and satanism!
          </p>

          <p>
            Nine lives aren’t an excuse to be ignorant of the dangers as
            well as the ups and downs of living a healthy and safe life,
            free from gun-related accidents.
          </p>

          <p>
            With this book you’ll sleep easy, knowing Whiskers has all
            the tools that he needs to go out into the world in a safe
            and positive manner.
          </p>

          <div className="buttons">
            <button>How to Talk to Your Cat on Amazon</button>
            <button>How to Talk to Your Cat on Kindle</button>
            <button className="orange">Listen on Audible</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Book;
