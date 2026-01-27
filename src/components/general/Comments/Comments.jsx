import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import remyAvatar from "../../../images/avatar/1.jpg";

export default function Comments({ comments }) {
  return (
    <List
      sx={{
        width: "100%",
        maxWidth: 360,
        bgcolor: "background.paper",
        m: "24px auto",
      }}
    >
      {comments.slice(0, 2).map((comment) => (
        <div key={comment.id}>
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

          <Divider variant="inset" component="li" />
        </div>
      ))}
    </List>
  );
}
