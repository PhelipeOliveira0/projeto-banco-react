import { Link } from "react-router-dom"
import { IconLogo } from "../../components/Icons/index.tsx"
import { Container, StyledHeader, List, ListItem } from "./styles.tsx"
import { useAuthContext } from "../../app/hooks/useAuthContext.tsx"
import { AuthenticadedActionList } from "./AuthenticadedActionList.tsx"
import { UnauthenticadedActionList } from "./UnauthenticadedActionList.tsx"

export const Header = () => {
    const { session } = useAuthContext()
    return (<StyledHeader>
        <Container>
            <List>
                <ListItem>
                    <Link to="/">
                        <IconLogo />
                    </Link>
                </ListItem>
            </List>
            { session ? <AuthenticadedActionList /> : <UnauthenticadedActionList /> }
        </Container>
    </StyledHeader>)
}