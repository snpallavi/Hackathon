package com.hackathon.ACKO.service;


import org.springframework.core.io.ByteArrayResource;

public class MultipartInputResource extends ByteArrayResource {

    private final String filename;

    public MultipartInputResource(byte[] byteArray, String filename) {
        super(byteArray);
        this.filename = filename;
    }

    @Override
    public String getFilename() {
        return this.filename;
    }
}

