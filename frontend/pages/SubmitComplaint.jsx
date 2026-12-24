import ComplaintForm from "../components/ComplaintForm";

function SubmitComplaint() {
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">New request</p><h2>Submit Complaint</h2></div></div>
      <section className="form-card">
      <ComplaintForm />
      </section>
    </div>
  );
}

export default SubmitComplaint;
