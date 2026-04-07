#!/bin/bash

# Fetch all branches from origin
git fetch origin

# Reset current branch to match main-to-github
git reset --hard origin/main-to-github

echo "Branch has been reset to match origin/main-to-github"
