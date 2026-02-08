import { z } from "zod";

export const elevesSchema = z.object({
  nom: z.string().min(3, "Le nom doit contenir au moins 3 caractères"),

  prenoms: z.string().min(3, "Les prénoms sont obligatoires"),

  email: z.string().email("Email invalide"),

  age: z.number().min(2, "L'âge doit être supérieur à 1"),

  classe: z.string().min(1, "Veuillez sélectionner une classe"),

  nomEducateur: z.string().min(3, "Le nom de l'éducateur est obligatoire"),

  estDoublant: z.boolean(),
});
