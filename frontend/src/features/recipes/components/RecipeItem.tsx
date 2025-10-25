import type React from "react";
import type { IRecipe } from "../../../types";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardMedia,
  Link,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { API_URL } from "../../../constants";

interface RecipeItemProps {
  filter: "all" | "user";
  recipeData: IRecipe;
  userId?: string;
  deleteLoading: boolean | string;
  onDelete: (id: string) => void;
}

const RecipeItem: React.FC<RecipeItemProps> = ({
  filter,
  recipeData,
  userId,
  deleteLoading,
  onDelete,
}) => {
  const { _id, author, title, image } = recipeData;

  const imageUrl = API_URL + "images/" + image;
  return (
    <Card
      sx={{
        boxShadow: 10,
        borderRadius: 1,
        minWidth: 250,
        maxWidth: 400,
        overflow: "hidden",
      }}
    >
      <CardMedia
        component="img"
        image={imageUrl}
        sx={{
          width: "100%",
          height: 200,
          objectFit: "cover",
        }}
      />

      <Box p={1}>
        <Link
          sx={{
            color: "primary",
            textDecoration: "none",
            fontSize: 18,
          }}
          component={RouterLink}
          to={`/recipes/${_id}`}
        >
          {title}
        </Link>
      </Box>

      {filter === "all" && (
        <Box p={1} display="flex" gap={1}>
          <Typography>By:</Typography>
          <Link
            sx={{
              color: "primary",
              textDecoration: "none",
              fontSize: 18,
            }}
            component={RouterLink}
            to={`/user-recipes/${author._id}`}
          >
            {author.displayName}
          </Link>
        </Box>
      )}

      {filter === "user" && author._id === userId && (
        <CardActions
          sx={{
            justifyContent: "center",
            pt: 0,
          }}
        >
          <Button
            variant="contained"
            color="error"
            loading={deleteLoading === _id}
            onClick={() => onDelete(_id)}
          >
            Delete
          </Button>
        </CardActions>
      )}
    </Card>
  );
};

export default RecipeItem;
