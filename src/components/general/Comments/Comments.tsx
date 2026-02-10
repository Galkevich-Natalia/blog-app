import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import remyAvatar from "../../../images/avatar/1.jpg";
import { useParams } from "react-router-dom";
import { useGetPostCommentsQuery } from "../../../services/postsApi";
import React from "react";

export default function Comments() {
  const params = useParams();
  const postId = params.id;

  const { data: comments, error: commentsError } =
    useGetPostCommentsQuery(postId);

  if (commentsError) {
    return <p>Error loading comments</p>;
  }

  return (
    <List
      sx={{
        width: "100%",
        maxWidth: "100%",
        bgcolor: "background.paper",
        m: "24px 0",
      }}
    >
      {comments?.map((comment, index) => (
        <React.Fragment key={comment.id}>
          <ListItem alignItems="flex-start">
            <ListItemAvatar>
              <Avatar src={remyAvatar} alt="User" />
            </ListItemAvatar>

            <ListItemText
              primary="Comment"
              secondary={
                <Typography variant="body2">{comment.body}</Typography>
              }
            />
          </ListItem>

          {index === comments.length - 1 ? null : (
            <Divider variant="inset" component="li" />
          )}
        </React.Fragment>
      ))}
    </List>
  );
}
