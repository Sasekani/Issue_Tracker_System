package com.app.issuetracker.service;

import com.app.issuetracker.model.Issue;
import com.app.issuetracker.repository.IssueRepo;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class IssueService {

    private final IssueRepo issueRepo;
    public IssueService(IssueRepo issueRepo) {
        this.issueRepo = issueRepo;
    }

    public Issue createIssue(Issue issue) {
        return issueRepo.save(issue);
    }

    public List<Issue> getAllIssues() {
        return issueRepo.findAll();
    }

    public Issue updateStatus(Long id, Issue.Status status) {
        return issueRepo.findById(id)
                .map(issue -> {
                    issue.setStatus(status);
                    return issueRepo.save(issue);
                })
                .orElseThrow(() -> new NoSuchElementException("Issue not found with id: " + id));
    }
}