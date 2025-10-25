import type React from "react";
import type { RecipeInput } from "../../../types";
import { useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import FileInput from "../../../components/UI/FileInput/FileInput";

interface RecipeFormProps {
  onSubmit: (recipeData: RecipeInput) => void;
  loading: boolean;
}

const RecipeForm: React.FC<RecipeFormProps> = ({ onSubmit, loading }) => {
  const [recipeData, setRecipeData] = useState<RecipeInput>({
    title: "",
    recipe: "",
    image: null,
  });

  const [errors, setErrors] = useState({
    title: "",
    recipe: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setRecipeData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (file) {
      setRecipeData((prev) => ({
        ...prev,
        image: file,
      }));

      setErrors((prev) => ({ ...prev, image: "" }));
    } else {
      setRecipeData((prev) => ({
        ...prev,
        image: null,
      }));
    }
  };

  const validate = () => {
    const newErrors = {
      title: "",
      recipe: "",
      image: "",
    };

    if (recipeData.title.trim() === "") {
      newErrors.title = "Recipe title is required";
    }

    if (recipeData.recipe.trim() === "") {
      newErrors.recipe = "Recipe is required";
    }

    if (!recipeData.image) {
      newErrors.image = "Image is required";
    }

    setErrors(newErrors);

    return !(newErrors.title || newErrors.recipe || newErrors.image);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    onSubmit(recipeData);

    setRecipeData({
      title: "",
      recipe: "",
      image: null,
    });
  };

  return (
    <Box py={1}>
      <Stack
        width="100%"
        spacing={2}
        mt={1}
        component="form"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Title"
          name="title"
          value={recipeData.title}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.title)}
          helperText={errors.title}
        />
        <TextField
          label="Recipe"
          name="recipe"
          value={recipeData.recipe}
          onChange={handleChange}
          fullWidth
          multiline
          rows={3}
          error={Boolean(errors.recipe)}
          helperText={errors.recipe}
        />

        <Stack>
          <FileInput onChange={handleImageChange} />

          <Typography color="error" variant="caption" pt="5px" px={2}>
            {errors.image}
          </Typography>
        </Stack>

        <Button fullWidth variant="contained" type="submit" loading={loading}>
          Create recipe
        </Button>
      </Stack>
    </Box>
  );
};

export default RecipeForm;
