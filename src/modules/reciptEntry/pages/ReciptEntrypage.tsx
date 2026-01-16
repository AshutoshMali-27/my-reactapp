import { Button, Card } from "flowbite-react";
import React from "react";
import ReciptForm from "../component/ReciptForm";

export default function ReciptEntrypage() {
  return (
    <div>
      <Card className="max-w-xlg">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h6 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Recipt Entry
            </h6>
            <Button pill>Back</Button>
          </div>
          <div>
            <ReciptForm />
          </div>
        </div>
      </Card>
    </div>
  );
}
