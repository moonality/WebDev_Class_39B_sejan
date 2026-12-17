import { Link } from "react-router-dom";
import Container from "../layout/container";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";

export default function CommunityCta() {
  const { user } = useAuth();
  return (
    <section className="bg-brand-700 py-14 text-center text-white sm:py-16">
      <Container>
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to waste less?</h2>
        <p className="mx-auto mt-3 max-w-xl text-brand-100">
          Start tracking your kitchen today and turn near-expiry food into your
          next meal.
        </p>
        <div className="mt-8 flex justify-center">
          {user ? (
            <Button as={Link} to="/dashboard" variant="light">
              Open my pantry
            </Button>
          ) : (
            <Button as={Link} to="/register" variant="light">
              Create a free account
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
