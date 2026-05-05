import React, { useEffect } from 'react'

const SelectYearReport = ({ yearInput, setYearInput }) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear - i);

  return (
    <div>
      <select
      defaultValue={yearInput} 
      onChange={(e) => setYearInput(e.target.value)}
      className="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 p-2 pe-10">
        {years.map(year => (
          <option
            key={year}
            value={year}
            className="p-2 text-gray-700 hover:bg-blue-100"
          >
            {year}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SelectYearReport


// import { useState } from 'react'
// import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
// import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid'

// const SelectYearReport = () => {
//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: 20 }, (_, i) => currentYear - i);
//   const [selected, setSelected] = useState(years[0])

//   return (
//     <Listbox value={selected} onChange={setSelected}>
//       <Label className="block text-sm font-medium leading-6 text-gray-900">Assigned to</Label>
//       <div className="relative mt-2">
//         <ListboxButton className="relative w-full cursor-default rounded-md bg-white py-1.5 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm sm:leading-6">
//           <span className="flex items-center">
//             <span className="ml-3 block truncate">{selected}</span>
//           </span>
//           <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2">
//             <ChevronUpDownIcon aria-hidden="true" className="h-5 w-5 text-gray-400" />
//           </span>
//         </ListboxButton>

//         <ListboxOptions
//           transition
//           className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
//         >
//           {people.map((year, i) => (
//             <ListboxOption
//               key={i}
//               value={year}
//               className="group relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 data-[focus]:bg-indigo-600 data-[focus]:text-white"
//             >
//               <div className="flex items-center">
//                 <span className="ml-3 block truncate font-normal group-data-[selected]:font-semibold">
//                   {year}
//                 </span>
//               </div>

//               <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-indigo-600 group-data-[focus]:text-white [.group:not([data-selected])_&]:hidden">
//                 <CheckIcon aria-hidden="true" className="h-5 w-5" />
//               </span>
//             </ListboxOption>
//           ))}
//         </ListboxOptions>
//       </div>
//     </Listbox>
//   )
// }

// export default SelectYearReport