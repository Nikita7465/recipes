import { type ChangeEvent, type FC, useRef, useState } from "react";
import { Box, Button, Stack } from "@mui/material";

interface Props {
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  label?: string;
}

const FileInput: FC<Props> = ({
  onChange,
  name = "image",
  label = "Load image",
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;

    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview("");
    }

    onChange(e);
  };

  const activateInput = () => {
    inputRef.current?.click();
  };

  return (
    <>
      <input
        type="file"
        hidden
        ref={inputRef}
        name={name}
        onChange={onFileChange}
      />

      <Stack spacing={2}>
        <Button variant="contained" onClick={activateInput} fullWidth>
          {label}
        </Button>

        {imagePreview && (
          <Box sx={{ textAlign: "center" }}>
            <Box
              component="img"
              src={imagePreview}
              maxWidth="100%"
              maxHeight={200}
              borderRadius={1}
            />
          </Box>
        )}
      </Stack>
    </>
  );
};

export default FileInput;
