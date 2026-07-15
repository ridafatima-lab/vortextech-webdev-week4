function ErrorMessage({ message = 'Something went wrong. Please try again.' }) {
  return (
    <div className="error-state" role="alert">
      <strong>Unable to load data</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
