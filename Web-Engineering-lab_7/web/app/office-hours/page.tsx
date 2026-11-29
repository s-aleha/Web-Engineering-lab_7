import { getSlots } from "@/lib/slots";
import SlotButton from "./SlotButton";

export const metadata = { title: "Office Hours" };

export default async function OfficeHoursPage() {
  const slots = await getSlots();

  return (
    <section aria-labelledby="office-heading">
      <h1 id="office-heading">Office Hours</h1>
      <table>
        <caption>Weekly office hours</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Time</th>
            <th scope="col">Location</th>
            <th scope="col">Book</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((s) => (
            <tr key={s.day}>
              <th scope="row">{s.day}</th>
              <td>
                <time dateTime={s.start}>{s.start}</time>–
                <time dateTime={s.end}>{s.end}</time>
              </td>
              <td>{s.room}</td>
              <td>
                <SlotButton day={s.day} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
