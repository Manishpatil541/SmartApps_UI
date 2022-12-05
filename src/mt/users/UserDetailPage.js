import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Panel } from "primereact/panel";
import Spinner from '../../hoc/Spinner/Spinner';

import UserService from "./userservice";
import EditUser from "./edituser";
import { userProfileRefreshContext } from "./context";

const userservice = new UserService();

export function UserDetailPage() {
    // get customer id from url param
    let { profileId } = useParams();
    const [profile, setProfile] = useState();
    console.log(profile)
    const getUserProfile = () => {
        userservice
            .getProfileDetails(profileId)
            .then((data) => setProfile(data));
    };

    useEffect(() => {
        userservice
            .getProfileDetails(profileId)
            .then((data) => setProfile(data));
    }, [profileId]);

    return (
        <userProfileRefreshContext.Provider
            value={{ getUserProfile: getUserProfile, profile: profile }}
        >
            {profile ? (
                <div className="grid">
                    <div className="col-12 md:col-8 md:col-offset-2">
                        <Panel header="CustomerPo Detail">
                            <EditUser profile={profile} />
                        </Panel>
                    </div>
                </div>
            ) : (
                <Spinner />
            )}
        </userProfileRefreshContext.Provider>
    );
}
