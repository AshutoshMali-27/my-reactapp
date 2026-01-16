import { Card } from "flowbite-react";
import React from "react";
import { FaUser } from "react-icons/fa";

export default function Dashboard() {
  const totalAssignAP = 120;
  return (
    <div>
      <div className="mt-4 grid grid-cols-4 gap-4">
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                <FaUser className="h-6 w-6" />
              </div>

              {/* Text content */}
              <div>
                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Total Assign AP
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalAssignAP}
                </div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Critical AP
                </div>
                <div className="text-2xl font-bold text-gray-900">45</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Normal AP
                </div>
                <div className="text-2xl font-bold text-gray-900">80</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Total AP
                </div>
                <div className="text-2xl font-bold text-gray-900">125</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  System Audited
                </div>
                <div className="text-2xl font-bold text-gray-900">90</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          {" "}
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Needs Review
                </div>
                <div className="text-2xl font-bold text-gray-900">12</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Under Review
                </div>
                <div className="text-2xl font-bold text-gray-900">30</div>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Compliant
                </div>
                <div className="text-2xl font-bold text-gray-900">100</div>
              </div>
            </div>
          </Card>
        </div>
        <div>
          <Card className="cursor-pointer transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <FaUser className="h-6 w-6" />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500">
                  Non Compliant
                </div>
                <div className="text-2xl font-bold text-gray-900">25</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
