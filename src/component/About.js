const About = () => {
  return (
    <>
      <div className="container">
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b"
                    className="img-fluid rounded-4 shadow-lg"
                    alt="Productivity workspace"
                  />

                  <div
                    className="position-absolute bottom-0 start-0 translate-middle-y bg-white p-3 rounded-4 shadow d-none d-md-block"
                    style={{ width: "220px" }}
                  >
                    <h6 className="fw-bold mb-1 text-primary">10K+ Users</h6>
                    <small className="text-muted">Trust TodoList daily</small>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <span className="text-uppercase text-primary fw-semibold small">
                  About Our App
                </span>
                <h2 className="fw-bold display-6 mt-2 mb-4">
                  Smart Task Management <br /> Made Simple
                </h2>

                <p className="text-muted mb-4">
                  TodoList is a modern productivity tool designed to help
                  individuals and teams stay organized, focused, and efficient.
                  Whether you're managing daily goals or complex projects, our
                  intuitive interface makes task tracking effortless.
                </p>

                <div className="row mb-4">
                  <div className="col-sm-6">
                    <p className="mb-2">✔ Clean & Minimal Design</p>
                    <p className="mb-2">✔ Fast & Responsive</p>
                  </div>

                  <div className="col-sm-6">
                    <p className="mb-2">✔ Secure Data Storage</p>
                    <p className="mb-2">✔ Easy Task Organization</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
