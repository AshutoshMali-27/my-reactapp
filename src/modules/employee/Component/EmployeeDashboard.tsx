import { Badge, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";

import React from "react";

export default function EmployeeDashboard() {
  return (
    <Card className="max-w-full">
      <Tabs aria-label="Tabs with icons" variant="underline">
        <TabItem active title="Basic Information" icon={HiUserCircle}>
          <div className="space-y-4">
            <Card className="max-w-full">
              <div className="flex items-center justify-between">
                <h2 className="text-md font-bold tracking-tight text-blue-600 dark:text-blue-300">
                  Personal information
                </h2>
                <Badge
                  className="flex h-5 w-12 items-center justify-center"
                  color="yellow"
                >
                  edit
                </Badge>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Date of Birth :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  1984-03-17
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Gender :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">Male</span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Nationality :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">Indian</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Marital Status :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">Married</span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Joined Date :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  2005-08-03
                </span>
              </div>
            </Card>
            <Card className="max-w-full">
              <div className="flex items-center justify-between">
                <h2 className="text-md font-bold tracking-tight text-blue-600 dark:text-blue-300">
                  Identification
                </h2>
                <Badge
                  className="flex h-5 w-12 items-center justify-center"
                  color="yellow"
                >
                  edit
                </Badge>
              </div>

              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  National ID :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  294-38-3535
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Social Insurance :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">-</span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Personal Tax ID :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">-</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Health Insurance :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">-</span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Additional IDs :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  294-38-3535
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Driving License :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">-</span>
              </div>
            </Card>
            <Card className="max-w-full">
              <div className="flex items-center justify-between">
                <h2 className="text-md font-bold tracking-tight text-blue-600 dark:text-blue-300">
                  Contact Information
                </h2>
                <Badge
                  className="flex h-5 w-12 items-center justify-center"
                  color="yellow"
                >
                  edit
                </Badge>
              </div>

              <div className="grid grid-cols-6 gap-2">
                <div className="col-span-6">
                  <span className="text-md-3 mr-3 font-bold dark:text-gray-100">
                    Address :
                  </span>
                  <span className="pt-1 text-sm dark:text-gray-100">
                    2772 Flynn Street, Willoughby
                  </span>
                </div>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  City :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  Willoughby
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Country :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  United States
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Postal/Zip Code :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">44094</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Home Phone :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  440-953-4578
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Work Phone :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  440-953-4578
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Private Email :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  icehrm67@gmail.com
                </span>
              </div>
            </Card>

            <Card className="max-w-full">
              <div className="flex items-center justify-between">
                <h2 className="text-md font-bold tracking-tight text-blue-600 dark:text-blue-300">
                  Job Details
                </h2>
                <Badge
                  className="flex h-5 w-12 items-center justify-center"
                  color="yellow"
                >
                  edit
                </Badge>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Job Title :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  Chief Executive Officer
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Employment Status :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  Full Time Permanent
                </span>
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Department :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  Your Company
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                <span className="text-m-md-3 font-bold dark:text-gray-100">
                  Manager :
                </span>
                <span className="pt-1 text-sm dark:text-gray-100">
                  Lala Lamees
                </span>
              </div>
            </Card>
          </div>
        </TabItem>
        <TabItem title="Qualifications" icon={MdDashboard}></TabItem>
      </Tabs>
    </Card>
  );
}
