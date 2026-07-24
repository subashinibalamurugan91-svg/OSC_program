Step 1: Open your project
Open VS Code.
Open your project folder (login form).
Step 2: Open the Terminal
Click Terminal → New Terminal.
The terminal should open in your project folder.

Example:

PS C:\MCA lab\login form>
Step 3: Initialize Git

Type:

git init
What it does

This creates a hidden .git folder. It tells Git:

"Start tracking this project."

Step 4: Add all project files

Type:

git add .
What it does

Git prepares all your files to be saved in the next commit.

Think of it like:

You have written an assignment.
git add . puts all the pages together, ready to submit.
Step 5: Save a snapshot (Commit)

Type:

git commit -m "Initial commit"
What it does

Git saves a snapshot of your project.

Think of it like pressing Save in a document.

Step 6: Create a repository on GitHub
Go to GitHub.
Click New Repository.
Name it IMS-Task.
Click Create Repository.

Now GitHub gives you this URL:

https://github.com/subashinibalamurugan91-svg/IMS-Task.git
Step 7: Connect your project to GitHub

Type:

git remote add origin https://github.com/subashinibalamurugan91-svg/IMS-Task.git
What it does

This tells Git:

"When I upload my project, send it to this GitHub repository."

remote = another location (GitHub)
origin = the name Git gives to that remote repository
Step 8: Rename the branch

Type:

git branch -M main
What it does

It renames your current branch to main, which is GitHub's default branch.

Step 9: Upload the project

Type:

git push -u origin main
What it does
push → uploads your project
origin → the GitHub repository
main → the branch you're uploading
-u → remembers this connection so future pushes are easier
Step 10: Check GitHub

Refresh your GitHub repository page.

You should now see your project files online.

When you make changes later

Suppose you edit index.html.

Then use:

1. Add the changes
git add .
2. Save the new version
git commit -m "Updated login page"
3. Upload the new version
git push

Notice that after the first push, you only need these three commands because Git already remembers the remote repository.

Easy way to remember
Create Project
      ↓
git init
      ↓
git add .
      ↓
git commit -m "message"
      ↓
Create GitHub Repository
      ↓
git remote add origin <repository URL>
      ↓
git branch -M main
      ↓
git push -u origin main
Memory Trick
git init → Start Git.
git add . → Prepare all files.
git commit -m "message" → Save a version.
git remote add origin → Connect to GitHub.
git push → Upload to GitHub.