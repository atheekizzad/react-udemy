import React, { useEffect, useRef, useState } from "react";
import Link from "../Components/Link";
import List from "../Components/List";
import styled from "styled-components";

// Styled components
const ProfileWrapper = styled.div`
  width: 50%;
  margin: 10px auto;
`;
const Avatar = styled.img`
  width: 150px;
`;

function Profile() {
  const [git, setGit] = useState({
    data: {},
    repositories: [],
    loading: true,
    error: "",
  });
  const mounted = useRef(true);

  async function fetchData() {
    if (mounted.current) {
      try {
        // Fetch user profile from GitHub
        const profile = await fetch("https://api.github.com/users/Izzad");
        if (!profile.ok) {
          throw new Error(`Error fetching profile: ${profile.statusText}`);
        }
        const profileText = await profile.text();
        console.log("Profile Response Text:", profileText);
        const profileJson = JSON.parse(profileText);

        if (profileJson) {
          // Fetch repositories from GitHub
          const repos = await fetch(profileJson.repos_url);
          const repoJson = await repos.json();

          console.log(repoJson);

          // Update state with profile and repository data
          setGit({
            ...git,
            data: profileJson,
            repositories: repoJson,
            loading: false,
          });
        }
      } catch (error) {
        // Handle errors
        setGit({
          loading: false,
          error: error.message,
        });
      }
    }
  }

  useEffect(() => {
    fetchData();
    return function cleanUp() {
      mounted.current = false;
    };
  }, []);

  if (git.loading || git.error) {
    return <div>{git.loading ? "loading" : git.error}</div>;
  }

  // Prepare profile data
  const items = [
    {
      label: "html_url",
      value: <Link url={git.data.html_url} title="Github URL" />,
    },
    {
      label: "repos_url",
      value: git.data.repos_url,
    },
    {
      label: "location",
      value: git.data.location || "Not available", // Fallback value
    },
    {
      label: "email",
      value: git.data.email || "Not available", // Fallback value
    },
    { label: "public_repos", value: git.data.public_repos },
    { label: "created_at", value: git.data.created_at },
  ];

  // Prepare project data (repositories)
  const projects = git.repositories.map((repository) => ({
    label: repository.name,
    value: <Link url={repository.html_url} title="Github URL" />,
  }));

  return (
    <ProfileWrapper>
      <Avatar
        className="Profile-Avatar"
        src={git.data.avatar_url}
        alt="User Avatar" // Added alt text for accessibility
      />
      <List items={items} title="Profile" />
      <List items={projects} title="Projects" />
    </ProfileWrapper>
  );
}

export default Profile;
