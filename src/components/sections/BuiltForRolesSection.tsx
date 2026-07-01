import { motion } from "framer-motion";
import { roles } from "../../data/roles";
import { Container } from "../ui/Container";
import { RoleBadge } from "../ui/RoleBadge";
import { SectionHeading } from "../ui/SectionHeading";

/** Built for Every Role — staggered role badge pills with radial glow */
export function BuiltForRolesSection() {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(139,92,246,0.12) 0%, rgba(0,145,255,0.08) 40%, transparent 70%)",
        }}
      />
      <Container className="relative">
        <SectionHeading
          title="Built for Every Role"
          subtitle="Mega HCM adapts to every stakeholder in your organization — from administrators to IT teams."
        />

        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
            {roles.slice(0, 3).map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <RoleBadge label={role} />
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl pl-8">
            {roles.slice(3).map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 3) * 0.08 }}
              >
                <RoleBadge label={role} />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
