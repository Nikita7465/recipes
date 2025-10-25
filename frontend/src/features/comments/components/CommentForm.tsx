import { Box, Button, Stack, TextField } from "@mui/material";
import React, { useState } from "react";

interface CommentFormProps {
  onSubmit: (text: string) => void;
  loading: boolean;
}

const CommentForm: React.FC<CommentFormProps> = ({ onSubmit, loading }) => {
  const [text, setText] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (text.trim() === "") return;

    onSubmit(text);

    setText("");
  };

  return (
    <Box py={1}>
      <Stack
        direction="row"
        spacing={2}
        mt={1}
        component="form"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Enter your comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
          fullWidth
        />

        <Button
          variant="contained"
          type="submit"
          disabled={text.trim() === ""}
          loading={loading}
        >
          Send
        </Button>
      </Stack>
    </Box>
  );
};

export default CommentForm;
