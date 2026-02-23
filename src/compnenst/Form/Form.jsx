import "./Form.css";

const Form = () => {
  const inputs = [
    {
      id: 1,
      type: "text",
      name: "name",
      placeholder: "Name",
    },
    {
      id: 2,
      type: "email",
      name: "email",
      placeholder: "Email",
    },
    {
      id: 3,
      type: "text",
      name: "subject",
      placeholder: "Subject",
    },
  ];

  return (
    <div className="form-container">
      <h2 className="form-title">Send a message to us!</h2>

      <form className="contact-form">
        {inputs.map((input) => (
          <input
            key={input.id}
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            className="form-input"
          />
        ))}

        <textarea
          name="message"
          placeholder="Message"
          className="form-textarea"
          rows="6"
        ></textarea>

        <button type="submit" className="form-submit-btn">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Form;
