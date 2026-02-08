// import React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import type { iStudent } from "@/interfaces/student.types";
import { elevesSchema } from "@/schema/eleves";
import { useState } from "react";
import { z } from "zod";

export default function Application() {
  const [formulaireEleves, setFromulaireEleves] = useState<iStudent>({
    nom: "",
    prenoms: "",
    email: "",
    age: "",
    classe: "",
    nomEducateur: "",
    estDoublant: false,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ElevesForm, string>>
  >({});

  type ElevesForm = z.infer<typeof elevesSchema>;

  const handleEnregistrerEleve = (
    e: React.FormEvent<HTMLFormElement>,
  ): void => {
    e.preventDefault();

    const result = elevesSchema.safeParse(formulaireEleves);

    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ElevesForm, string>> = {};

      result.error.issues.forEach((issue) => {
        const fieldName = issue.path[0] as keyof ElevesForm;
        fieldErrors[fieldName] = issue.message;
      });

      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));

      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    console.log("Formulaire valide :", result.data);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setFromulaireEleves((prevState) => ({
      ...prevState,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  return (
    <div className="w-10/12 max-w-7xl mx-auto px-4 mt-5">
      <div>
        <h1 className="text-2xl font-extrabold text-blue-950">
          Application de gestions des élèves
        </h1>
      </div>

      <div>
        <p className="text-sm font-bold text-gray-600 my-4 ">
          Formulaire d'ajout
        </p>

        <div className="w-[50%] border border-gray-200 p-2 rounded-lg">
          <form action="" onSubmit={handleEnregistrerEleve}>
            <Field className="">
              <div className="flex items-center gap-3 w-full">
                {/* Nom */}
                <div>
                  <FieldLabel
                    htmlFor="input-field-username"
                    className="text-xs font-bold"
                  >
                    Nom
                  </FieldLabel>
                  <Input
                    id="input-field-username"
                    type="text"
                    placeholder=" Exemple: N'dah"
                    name="nom"
                    value={formulaireEleves.nom}
                    onChange={handleChange}
                  />

                  {errors.nom && (
                    <p className="text-red-500 text-xs mt-1">{errors.nom}</p>
                  )}
                </div>

                {/* Prénoms */}
                <div className="w-full">
                  <FieldLabel
                    htmlFor="input-field-lastname"
                    className="text-xs font-bold"
                  >
                    Prénoms
                  </FieldLabel>
                  <Input
                    id="input-field-lastname"
                    type="text"
                    placeholder="Exemple : konan Amani"
                    name="prenoms"
                    value={formulaireEleves.prenoms}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="w-full">
                <FieldLabel
                  htmlFor="input-field-username"
                  className="text-xs font-bold"
                >
                  Email
                </FieldLabel>
                <Input
                  id="input-field-username"
                  type="text"
                  placeholder=" Exemple: amani@gmail.com"
                  name="email"
                  value={formulaireEleves.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <FieldLabel
                  htmlFor="input-field-age"
                  className="text-xs font-bold"
                >
                  Age
                </FieldLabel>
                <Input
                  id="input-field-age"
                  type="text"
                  placeholder=" Exemple: 18 "
                  name="age"
                  value={formulaireEleves.age}
                  onChange={handleChange}
                />
              </div>
              <div className="flex items-center gap-3">
                {/* Classe */}
                <div>
                  <FieldLabel
                    htmlFor="input-field-username"
                    className="text-xs font-bold"
                  >
                    classe
                  </FieldLabel>
                  <NativeSelect
                    name="classe"
                    value={formulaireEleves.classe}
                    onChange={handleChange}
                  >
                    <NativeSelectOption value="">
                      Selectionner une classe
                    </NativeSelectOption>
                    <NativeSelectOption value="6eme">6 eme</NativeSelectOption>
                    <NativeSelectOption value="5eme">5 eme</NativeSelectOption>
                    <NativeSelectOption value="4eme">4eme</NativeSelectOption>
                    <NativeSelectOption value="3eme">3eme</NativeSelectOption>
                    <NativeSelectOption value="2nde">2nde</NativeSelectOption>
                    <NativeSelectOption value="1ere">1ere</NativeSelectOption>
                    <NativeSelectOption value="Tle">
                      Terminale
                    </NativeSelectOption>
                  </NativeSelect>
                </div>

                {/* Professeur */}
                <div>
                  <FieldLabel
                    htmlFor="input-field-educateur"
                    className="text-xs font-bold"
                  >
                    Nom éducateur
                  </FieldLabel>
                  <Input
                    id="input-field-educateur"
                    type="text"
                    placeholder="Exemple : Kouadio Essan"
                    name="nomEducateur"
                    value={formulaireEleves.nomEducateur}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <Checkbox
                  id="doublant"
                  name="terms-checkbox-basic"
                  checked={formulaireEleves.estDoublant}
                  onCheckedChange={(checked) =>
                    setFromulaireEleves((prev) => ({
                      ...prev,
                      estDoublant: Boolean(checked),
                    }))
                  }
                />
                <FieldLabel
                  htmlFor="doublant"
                  className="text-xs text-gray-600"
                >
                  Doublant
                </FieldLabel>
              </div>
            </Field>

            <div className="mt-5">
              <Button type="submit" className="cursor-pointer text-xs w-full ">
                Ajouter
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
