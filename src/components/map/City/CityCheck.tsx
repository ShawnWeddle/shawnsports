import { Button } from "~/components/ui/button";
import { Field } from "~/components/ui/field";
import { Label } from "~/components/ui/label";
import { Checkbox } from "~/components/ui/checkbox";

const CityCheck = () => {
  return (
    <div className="absolute left-3 top-3 rounded bg-white p-1">
      <Field orientation="horizontal" className="rounded p-1">
        <Checkbox
          id="A1"
          name="A1"
          checked={true}
          onCheckedChange={() => {
            console.log("A1");
          }}
        ></Checkbox>
        <Label htmlFor="A1">A1</Label>
      </Field>
      <Field orientation="horizontal" className="rounded p-1">
        <Checkbox
          id="B2"
          name="B2"
          checked={true}
          onCheckedChange={() => {
            console.log("B2");
          }}
        ></Checkbox>
        <Label htmlFor="B2">B2</Label>
      </Field>
      <Field orientation="horizontal" className="rounded p-1">
        <Checkbox
          id="C3"
          name="C3"
          checked={true}
          onCheckedChange={() => {
            console.log("C3");
          }}
        ></Checkbox>
        <Label htmlFor="C3">C3</Label>
      </Field>
      <Field orientation="horizontal" className="rounded p-1">
        <Checkbox
          id="D4"
          name="D4"
          checked={true}
          onCheckedChange={() => {
            console.log("D4");
          }}
        ></Checkbox>
        <Label htmlFor="D4">D4</Label>
      </Field>
    </div>
  );
};

export default CityCheck;
